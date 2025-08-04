import {
    formatDate,
    startOfMonth,
    lastDayOfMonth,
    startOfWeek,
    endOfWeek,
    eachDayOfInterval,
    sub,
    add,
    isSameDay,
    isSameMonth
} from "date-fns";
import {DateButton} from "./dateButton.tsx";
import React, {useMemo, useState} from "react";

type DatePickerProps = {
    pickedDate: Date;
    onDateSelected: () => void;
}

export const DatePicker: React.FC<DatePickerProps> = ({ pickedDate, onDateSelected }) => {
    const [firstOfCurrentCalendarMonth, setFirstOfCurrentCalendarMonth] = useState<Date>(startOfMonth(new Date()));

    const handlePrevMonthClick = (): void => {
        setFirstOfCurrentCalendarMonth(sub(firstOfCurrentCalendarMonth, { months: 1 }));
    }

    const handleNextMonthClick = (): void => {
        setFirstOfCurrentCalendarMonth(add(firstOfCurrentCalendarMonth, { months: 1 }));
    }

    const datesToRender = useMemo(() => {
        const startOfWeekOfMonth: Date = startOfWeek(firstOfCurrentCalendarMonth, { weekStartsOn: 0 });
        const endOfWeekOfMonth: Date = endOfWeek(lastDayOfMonth(lastDayOfMonth(firstOfCurrentCalendarMonth)), { weekStartsOn: 0 });

        return eachDayOfInterval(
        {
            start: startOfWeekOfMonth,
            end: endOfWeekOfMonth
        });
    }, [firstOfCurrentCalendarMonth]);

    return <div className="date-picker">
        <div className="date-picker-header">
            <button className="prev-month-button month-button" onClick={handlePrevMonthClick}>&larr;</button>
            <div className="current-month">{formatDate(firstOfCurrentCalendarMonth, "MMMM - yyyy")}</div>
            <button className="next-month-button month-button" onClick={handleNextMonthClick}>&rarr;</button>
        </div>
        <div className="date-picker-grid-header date-picker-grid">
            <div>Sun</div>
            <div>Mon</div>
            <div>Tue</div>
            <div>Wed</div>
            <div>Thu</div>
            <div>Fri</div>
            <div>Sat</div>
        </div>
        <div className="date-picker-grid-dates date-picker-grid">
            {datesToRender.map((date: Date) => {
                return <DateButton
                    currentMonthInCalendar={firstOfCurrentCalendarMonth.getMonth()}
                    date={date}
                    key={date.toISOString()}
                    isSelected={isSameDay(date, pickedDate)}
                    isCurrentMonth={isSameMonth(firstOfCurrentCalendarMonth, date)}
                    onDateSelected={onDateSelected}/>
            })}
        </div>
    </div>
}