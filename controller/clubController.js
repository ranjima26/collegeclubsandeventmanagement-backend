const clubJoin = require("../model/clubjoinModel")
const Club = require("../model/clubModel");
const users = require("../model/userModel");
const eventParticipation = require("../model/eventParticipationModel")
const Event = require("../model/clubEventModel")
const Announcement = require("../model/clubAnnouncementModel")

//join club controller
exports.joinClubController = async (req, res) => {
  console.log("Inside join club controller");

  try {
    const { clubId, reason } = req.body;
    const userId = req.payload?.userId; // from jwtMiddleware controller know who is joining and which club

    console.log(" Received:", { clubId, reason, userId });

    // checking input validation
    if (!clubId || !reason || !userId) {
      return res.status(400).json("Missing required fields");
    }

    //  checking user exist in database
    const user = await users.findById(userId);
    if (!user) {
      return res.status(404).json("User not found");
    }

    // Check if already requested
    const existing = await clubJoin.findOne({ clubId, userId });
    if (existing) {
      console.log(" Already requested");
      return res.status(401).json("Already Requested to join Club");
    }

    //  Create new join request with username + email
    const newJoin = new clubJoin({
      clubId,
      userId,
      username: user.username,
      email: user.email,
      reason,

    });

    await newJoin.save();
    console.log( newJoin);

    res.status(200).json(newJoin);

  } catch (error) {
    console.error(" Error in joinClubController:", error);
    res.status(500).json("Server error");
  }
};








// Add new club (Admin only)
exports.addClubController = async (req, res) => {
  try {
    const { clubName, description } = req.body;

    if (!clubName || !description || !req.file) {
      return res.status(400).json("All fields are required");
    }

    const clubImage = req.file.filename; // here using multer

    const newClub = new Club({
      clubName,
      description,
      clubImage,
    });

    await newClub.save();

    return res.status(201).json(newClub);
  } catch (error) {
    return res.status(500).json(error);
  }
};





//  Fetch all clubs
exports.getAllClubsController = async (req, res) => {
  try {
    const clubs = await Club.find().sort({ createdAt: -1 }); //getting clubs from database here im using sort for showing last created club first
    res.status(200).json(clubs);
  } catch (error) {
    console.log(error);
    res.status(500).json("Server error");
  }
};




//get clubmemebers

const mongoose = require("mongoose");

exports.getClubMembersController = async (req, res) => {
  try {
    const clubId = req.params.id;  //clubid in url

    //  Check if club exists
    const club = await Club.findById(clubId);
    if (!club) {
      return res.status(404).json({ message: "Club not found" });
    }

    //  converting clubid to objctid bcz clubid smtyms string
    const objectClubId = new mongoose.Types.ObjectId(clubId);

    //  Fetch members
    const joinedMembers = await clubJoin
      .find({ clubId: objectClubId })
      .populate("userId", "username email profileImage");

    res.status(200).json({
      name: club.clubName,
      members: joinedMembers,
    });
  } catch (error) {
    console.error("Error in getClubMembersController:", error);
    res.status(500).json({ message: "Server error" });
  }
};







//get event club leader
exports.getEventsController = async (req, res) => {
  try {
    const { club } = req.query;
    const events = await Event.find(club ? { club } : {});
    res.status(200).json(events);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch events" });
  }
};


//add eventparticipation user

exports.participateEventController = async (req, res) => {
  try {
    const { eventId, name, email, clubName } = req.body;
    const userId = req.payload?.userId;

    if (!eventId || !name || !email || !userId || !clubName) {
      return res.status(400).json("Missing required fields");
    }

    const existing = await eventParticipation.findOne({ eventId, userId });
    if (existing) {
      return res.status(409).json("Already requested for this event");
    }

    const newParticipation = new eventParticipation({
      eventId,
      userId,
      name,
      email,
      clubName,
      status: "pending",
    });

    await newParticipation.save();

    return res.status(200).json(newParticipation);

  } catch (error) {
    console.error("Error in participateEventController:", error);
    return res.status(500).json("Server error");
  }
};


//get all events
exports.getAllEventsController = async (req, res) => {
  try {
    const events = await Event.find();
    res.status(200).json(events);
  } catch (error) {
    console.error("Error fetching events:", error);
    res.status(500).json("Server error");
  }
};

//addevent clubleader

exports.addEventController = async (req, res) => {
  try {
    const { title, club, date, time, venue } = req.body;

    const existingEvent = await Event.findOne({ title })
    console.log(existingEvent);

    if (existingEvent) {
      res.status(401).json("This Event is Already Added")
    } else {
      const newEvent = new Event({
        title,
        club,
        date,
        time,
        venue
      });

      await newEvent.save();
      res.status(200).json(newEvent);
    }
  } catch (error) {
    console.log(error);
    res.status(500).json("Server error");
  }
};

//delete event clubleader
exports.deleteEventController = async (req, res) => {
  try {
    const { id } = req.params;
    await Event.findByIdAndDelete(id);
    res.status(200).json("Event deleted");
  } catch (error) {
    res.status(500).json("Server error");
  }
};

//update event clubleader
exports.updateEventController = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await Event.findByIdAndUpdate(id, req.body, { new: true });
    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json("Server error");
  }
};

//get participation clubleader side
exports.getParticipationRequestsController = async (req, res) => {
  console.log("inside getParticipationRequestsController");
  try {
    const participation = await eventParticipation.find().populate("eventId", "title");
    res.status(200).json(participation)

  } catch (error) {
    res.status(500).json(error)
  }

 
};

//aprove /reject
exports.updateParticipationStatusController = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    // APPROVE = update status
    if (status === "approved") {
      const updated = await eventParticipation.findByIdAndUpdate(
        id,
        { status },
        { new: true }
      );

      if (!updated) {
        return res.status(404).json("Request not found");
      }

      return res.status(200).json(updated);
    }

    // REJECT = delete request
    if (status === "rejected") {
      const deleted = await eventParticipation.findByIdAndDelete(id);

      if (!deleted) {
        return res.status(404).json("Request not found");
      }

      return res.status(200).json("Request rejected and removed");
    }

    return res.status(400).json("Invalid status");

  } catch (error) {
    console.error("Error updating participation status:", error);
    res.status(500).json("Server error");
  }
};

//add announcement clubleader

exports.addAnnouncementController = async (req, res) => {
  try {
    const { title, announcement, date, time } = req.body


    const existingAnnouncement = await Announcement.findOne({ title })
    console.log(existingAnnouncement);

    if (existingAnnouncement) {
      res.status(401).json("This Announcement is Already Added")
    } else {
      const newAnnouncement = new Announcement({
        title,
        announcement,
        date,
        time,
        
      });

      await newAnnouncement.save();
      res.status(200).json(newAnnouncement);
    }


  } catch (error) {
    console.log(error);
    
    res.status(500).json("Server error");
  }
}

//get announcementcontroller clubleader/user
exports.getAnnouncementController = async(req,res)=>{
  console.log("Inside getAnnouncementController");
  try {
    const announcements = await Announcement.find()
    res.status(200).json(announcements)
    
  } catch (error) {
    res.status(500).json(error);
  }
}

//get all clubmembers count admin dashboard

exports.getAllMembersController = async (req, res) => {
  try {
    const allMembers = await clubJoin
      .find()
      .populate("userId", "username email");

    res.status(200).json(allMembers); // returns array
  } catch (error) {
    console.error("Error in getAllClubMembersController:", error);
    res.status(500).json("server error");
  }
};

