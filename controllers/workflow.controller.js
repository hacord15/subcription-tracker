import {Subscription} from '../models/subscription.model.js';
import dayjs from 'dayjs';
import {createRequire} from 'module';
const require = createRequire(import.meta.url);

const REMINDERS = [7,5,2,1];

const {serve} = require('@upstash/workflow/express')

export const sendReminders = serve(async(context) => {
  const {subscriptionId} = context.requestPayload;
  const subcription = await fetchSubcription(context, subscriptionId);

    if (!subcription || subcription.status !== 'active') return;

    const renwewalDate = dayjs(subcription.renewalDate);

    if (renwewalDate.isBefore(dayjs())) {
      
            console.log(`Renewal date has passed for subcription ${subcription._id} . stopping workflow.`);

            return;
     
    }
    for(const dayBefore of REMINDERS) {
        const reminderDate = renwewalDate.subtract(dayBefore, 'day');
        if(reminderDate.isAfter(dayjs())){
            await sleepUntilReminder(context, `reminder-${dayBefore}`, reminderDate);
        }

        await triggerReminder(context, `reminder-${dayBefore}`);
    }
});


const fetchSubcription = async (context, subscriptionId) => {

    return await context.run('get subscription', ()=>{
        return Subscription.findById(subscriptionId).populate('user', 'name email');
    })
}

const sleepUntilReminder = async(context, MongoErrorLabel,date)=>{
    console.log(`Sleeping until ${label} reminder at ${date}`);
    await context.sleepUntil(label,date.toDate());
}

const triggerReminder = async(context, label)=>{
    return await context.run(label, async () => {
        console.log(`Triggering ${label} reminder`);

        //send email or notification logic here


      })
}