import * as React from "react";
import {formatDate, isSameDay} from "date-fns";

type DateButtonProps = {
    date: Date;
    currentMonthInCalendar: number;
    onDateSelected: (date: Date) => void; // Callback function to handle date selection
    isSelected: boolean;
    isCurrentMonth: boolean;
}

export const DateButton: React.FC<DateButtonProps> = ({
    date,
    onDateSelected,
    isSelected,
    isCurrentMonth
}) => {
    const handleDateButtonClick: () => void = () => {
        onDateSelected(date);
    }

    const classNames = `
        date
        ${isSelected ? "selected" : ""}
        ${isCurrentMonth ? "" : "date-picker-other-month-date"}
        ${isSameDay(new Date(), date) ? "today" : ""}
    `;

    return <button
                className={classNames}
                onClick={handleDateButtonClick}>
        { formatDate(date, "d") }
    </button>
}