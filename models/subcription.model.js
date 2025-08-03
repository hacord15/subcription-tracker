import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema(
    {   
        name: {
            type: String, 
            required: [true, "Subscription name is required"],
            trim: true,
            minLength: 2,
            maxLength: 100,
        },
        price: {
            type: Number, 
            required: [true, "Subscription price is required"],
            min: [0,"Price must be greater than 0"],   
        },
        currency: { 
            type: String, 
            enum: ["USD", "EUR", "GBP", "INR"],
            default: "USD", 
        },
        frequency: {
            type: String, 
            enum: ["monthly", "yearly",'daily', "weekly"], 
        },
        category: {
            type: String, 
            enum: ["sports", "entertainment", "education", "health", "technology", "lifestyle", "news"], 
            required: true,
        },
        paymentMethod: {
            type: String, 
            trim: true,
            required: true,
        },
        status: {
            type: String, 
            enum: ["active", "expire","cancelled"], 
            default: "active",
        },
        startDate: {
            type: Date, 
            required: true,
            validate: {
             validator:(value) => value <= new Date(),         
             message: "Start date must be in the past "
            }
        },
        renewalDate: {
            type: Date, 
            required: true,
            validate: {
             validator:function (value){
                return value > this.startDate;
             },         
             message: "Renewal date must be in the future "
            }
        },
        user: {
            type: mongoose.Schema.Types.ObjectId, 
            ref: "User", 
            required: true,
            index: true, // Indexing for faster lookups
        },
    },{timestamps:true});


    //auto calculate renewal date before saving
    subscriptionSchema.pre("save",function(next){
        if(!this.renewalDate){
            const renewalPeriods ={
                monthly: 30,
                yearly: 365,
                daily: 1,
                weekly: 7
            };
            this.renewalDate = new Date(this.startDate);
            this.renewalDate.setDate(this.renewalDate.getDate() + renewalPeriods[this.frequency]);
        }
        //Check expired or not 
        if(this.renewalDate < new Date()){
            this.status = "expire";
        }
        next(); 
    });

    const Subscription = mongoose.model("Subscription", subscriptionSchema);

    export default Subscription;