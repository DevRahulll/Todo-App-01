import User from "../models/user.models.js";
import Todo from "../models/todos.models.js";
import ApiError from "../utils/api-error.js";
import ApiResponse from "../utils/api-response.js";

export const createTodo = async (req, res) => {
  try {
    const { title, description, completed, priority, dueDate, category } =
      req.body;

    if (!title) throw ApiError.conflict("All fields are required");

    const newTodo = await Todo.create({
      user: req.user,
      title,
      description,
      completed,
      priority,
      dueDate,
      category,
    });

    ApiResponse.created(res, "Todo created successful", newTodo);
  } catch (error) {
    console.log("Error: ", error.message);
    throw ApiError.conflict("Internal Server Error");
  }
};

export const getAllTodo = async (req, res) => {
  // get the user ID
  // then display all the todos of that user
  try {
    const userId = req.user;

    const todos=await Todo.find({
      user:userId
    })

    if(!todos) return ApiResponse.noContent();

    ApiResponse.ok(res,"All Todos : ",todos);
  } catch (error) {
    throw ApiError.conflict("Internal Server Error");
  }
};

export const getSingleTodo=async(req,res)=>{
  //get the Todo id from params
  // db query to get single todo by todo id
  try {
    const {id}=req.params;

    if(!id) ApiError.badRequest("No id found! Please try again!");

    const todo=await Todo.findById(id);

    if(!todo) ApiError.conflic("No Todo found! Create new");

    ApiResponse.ok(res,"Todo : ", todo);
  } catch (error) {
    throw ApiError.conflict("Internal Server Error");
  }
}

export const deleteSingleTodo=async(req,res)=>{
  // get the todo id
  // find the id and delete id
  try {
    const {id}=req.params;

    if(!id) throw ApiError.badRequest("No id found! Try again");

    const todo=await Todo.findById(id);
    if(!todo) throw ApiError.conflict("No todo found");

    await Todo.findByIdAndDelete(id);

    ApiResponse.ok(res,"Deleted successful");
  } catch (error) {
    console.log(error.message)
    throw ApiError.conflict("Internal Server Error");
  }
}

export const toggleTodo=async(req,res)=>{
  try {
    const todoId=req.params.id;
    const updateTodo=req.body;

    if(!todoId || !toggleTodo) throw ApiError.conflict("All fields are required");

    const updatedTodo=await Todo.findByIdAndUpdate(todoId,updateTodo,{
      returnDocument:"after",
      runValidators:true
    });

    if(!updatedTodo) throw ApiError.conflict("Something went wrong while updating! Try again");

    ApiResponse.ok(res,"Updated successful", updatedTodo);
  } catch (error) {
    console.log(error.message)
    throw ApiError.conflict("Internal Server Error");
  }
}
