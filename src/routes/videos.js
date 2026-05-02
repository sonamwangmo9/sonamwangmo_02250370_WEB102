const express = require('express');
const router = express.Rputer();
const videoController = require('../controllers/videoController');

//GET/api/videos - GET all videos
router.get('/', videoController.getAllVideos);

//POST/API/VIDEOS -create new videp
router.post('/', videoController.createVideo);

//GET/api/videos:id - get video by ID
router.get('/:id', videoController.getVideoByID);

//PUT/api/videos/:id - update video
router.put('/:id', videoController.updateVideo);

//DELETE/api/videps/:id - Delete video
router.delete('/:id', videoController.deleteVideo);

//GET/api/videos/:id/likes - Get video comments
router.get('/:id/comments', videoController.getVideoComments);

//GET/api/videos/:id/likes - get like video
router.get('/:id/likes', videoController.getVideoLikes);

//POST/api/videos/:id/likes- like video
router.get('/:id/likes', videoController.likeVideo);

//DELETE/api/videos/:id/likes - unlike video
router.delete('/:id/likes', videoController.unlikeVideo);

module.exports = router;