const express = require("express")
const { registerController, loginController, updateAdminProfile } = require("./controller/userController")
const { joinClubController, addClubController, getAllClubsController, getClubMembersController, addEventController, getEventsController, participateEventController, getAllEventsController, deleteEventController, updateEventController, getParticipationRequestsController, updateParticipationStatusController, addAnnouncementController, getAnnouncementController, getAllMembersController, removeMemberController } = require("./controller/clubController")

const jwtMiddleware = require("./middleware/jwtMiddleware")
const adminMiddleware = require("./middleware/adminJwtMiddleware")
const multerConfig = require("./middleware/imageMulterMiddleware")

const router = express.Router() 

// Register
router.post("/register", registerController)

// Login
router.post("/login", loginController)

// Join Club user

router.post("/join-club" , jwtMiddleware , joinClubController)

//admin add club
router.post("/add-club",jwtMiddleware, adminMiddleware,multerConfig.single("clubImage"),addClubController)
//admin get all clubs
router.get("/get-all-clubs", jwtMiddleware, getAllClubsController);

//admin get all club memebers

router.get("/clubs/members/:id",getClubMembersController)



//get event clubleader side
router.get("/get-event",getEventsController)

//add event participation user
router.post("/event-participate",jwtMiddleware,participateEventController)

//get all evets
router.get("/get-all-events",getAllEventsController)

//add event clubleader
router.post("/event-add",addEventController)

//delete event clubleader
router.delete("/event-delete/:id", deleteEventController);

//update event clubleader
router.put("/event-update/:id", updateEventController);

// all event paricipation fetch clubleader part
router.get("/clubleader-fetch-event",getParticipationRequestsController)

//approve,reject clubleader
router.put("/update-status/event-participation/:id",updateParticipationStatusController)


//add announcement clubleader
router.post("/add-announcement",addAnnouncementController)

//get announcement clubleader
router.get("/get-aanouncement",getAnnouncementController)

//get all memberscount admin
router.get("/club/members",jwtMiddleware, getAllMembersController)


module.exports = router