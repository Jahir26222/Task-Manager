const {Router} = require('express') 
const taskRouter = Router()
const taskController = require('../controllers/task.controller')
const authMiddleware = require('../middlewares/auth.middleware')





taskRouter.post('/create-task',authMiddleware.authUser ,taskController.createTask)
taskRouter.get('/get-task',authMiddleware.authUser,taskController.getTask)
taskRouter.put('/status/:id',authMiddleware.authUser,taskController.toggleTask)
taskRouter.delete('/delete/:id',authMiddleware.authUser,taskController.deleteTask)

module.exports = taskRouter