import { useState, useEffect } from "react";

export function useBusinessHours() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStatus, setCurrentStatus] = useState("Checking...");

  const updateBusinessStatus = () => {
    // Get current time in Winnipeg (Central Time)
    const now = new Date();
    const winnipegTime = new Date(now.toLocaleString("en-US", { timeZone: "America/Winnipeg" }));
    
    const currentDay = winnipegTime.getDay(); // 0 = Sunday, 1 = Monday, etc.
    const currentHour = winnipegTime.getHours();
    
    // Business days: Monday (1) to Friday (5), 9 AM to 5 PM
    const isBusinessDay = currentDay >= 1 && currentDay <= 5;
    const isBusinessHour = currentHour >= 9 && currentHour < 17;
    const open = isBusinessDay && isBusinessHour;
    
    setIsOpen(open);
    setCurrentStatus(open ? "OPEN NOW" : "CLOSED");
  };

  const getDayStatus = (dayOfWeek: number) => {
    const now = new Date();
    const winnipegTime = new Date(now.toLocaleString("en-US", { timeZone: "America/Winnipeg" }));
    
    const currentDay = winnipegTime.getDay();
    const currentHour = winnipegTime.getHours();
    
    const isToday = currentDay === dayOfWeek;
    const isBusinessHour = currentHour >= 9 && currentHour < 17;
    
    return isToday && isBusinessHour;
  };

  useEffect(() => {
    updateBusinessStatus();
    const interval = setInterval(updateBusinessStatus, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  return { isOpen, currentStatus, getDayStatus };
}
