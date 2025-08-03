import { Router } from "express";
import authorize from "../middlewares/auth.middleware.js"; 
import {
  createSubscription,
  getUserSubscriptions,
  
} from "../controllers/subcription.controller.js";

const subcriptionRouter = Router();

// Sample route
subcriptionRouter.get('/', (req, res) => res.send({ title: "Get all subscriptions" }));

// Upcoming renewals (specific route first)
subcriptionRouter.get('/upcoming-renewals', (req, res) => res.send({ title: "Get upcoming renewals subscription" }));

// Get subscriptions for a user (specific route first)
subcriptionRouter.get('/user/:id', authorize, getUserSubscriptions); 

// Create subscription 
subcriptionRouter.post('/', authorize, createSubscription); 

// Cancel subscription 
subcriptionRouter.put('/:id/cancel', (req, res) => res.send({ title: "CANCEL subscription" }));

// Update subscription
subcriptionRouter.put('/:id', (req, res) => res.send({ title: "UPDATE subscription" }));

// Get subscription by ID (generic route last)
subcriptionRouter.get('/:id', (req, res) => res.send({ title: "Get subscription details" }));

// Delete subscription
subcriptionRouter.delete('/', (req, res) => res.send({ title: "DELETE subscription" }));

export default subcriptionRouter;
