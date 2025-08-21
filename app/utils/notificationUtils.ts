import servicesData from '@/data/services.json';
import queuesData from '@/data/queues.json';

export const checkAndSendClosingNotifications = () => {
    const now = new Date();
    const currentDay = now.toLocaleString('en-US', { weekday: 'long' });
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();

    // Check if it's a working day (Monday to Friday)
    const isWorkingDay = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].includes(currentDay);
    if (!isWorkingDay) {
        console.log("Not a working day, no closing notifications to send.");
        return;
    }

    // Check if it's closing time (5 PM GMT)
    // Note: This assumes the server running this code is also in GMT or handles timezone conversion.
    // For simplicity, we'll assume GMT for now.
    if (currentHour === 17 && currentMinute === 0) { // 5 PM GMT
        console.log("It's closing time! Checking for queues to notify.");

        servicesData.forEach(service => {
            service.locations.forEach(location => {
                // Filter queues for this specific service and location
                const relevantQueues = queuesData.filter(queue => 
                    queue.organization_name === service.name && 
                    // Assuming queue data also has location info, or we can infer it
                    // For now, we'll just use organization name as a proxy
                    // In a real app, queuesData would be dynamic and linked to locations
                    true 
                );

                if (relevantQueues.length > 0) {
                    const usersToNotify = relevantQueues.slice(0, 30); // First 30 users
                    console.log(`Sending closing notifications for ${service.name} - ${location.name}:`);
                    usersToNotify.forEach(userQueue => {
                        console.log(`  - Notifying user in queue for ${userQueue.service_name}. Your position: ${userQueue.your_position}`);
                        // In a real app, trigger push notification here
                        // Example: sendPushNotification(userQueue.userId, "Service Closed", "The service you are in queue for has closed for today. It will resume the next working day.");
                    });
                }
            });
        });
    } else {
        console.log("Not closing time yet.");
    }
};

// Example of how you might call this function (e.g., from a cron job or serverless function)
// checkAndSendClosingNotifications();
