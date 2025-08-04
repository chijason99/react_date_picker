import {useState} from 'react'
import {
    formatDate,
} from "date-fns";
import './App.css'
import './styles/styles.css'
import {DatePicker} from "./components/datePicker.tsx";

function App() {
  const [pickedDate, setPickedDate] = useState<Date>(new Date());
  const [showDatePicker, setshowDatePicker] = useState<boolean>(false);

  const onDateSelected = (date: Date): void => {
        setPickedDate(date);
  };

  const handleDatePickerButtonClick = (): void => {
      setshowDatePicker(!showDatePicker);
  }

  return (
      <>
          <div className="date-picker-container">
              <button
                  className="date-picker-button"
                  onClick={handleDatePickerButtonClick}>
                  {formatDate(pickedDate, "dd-MM-yyyy")}
              </button>

              { showDatePicker && <DatePicker pickedDate={pickedDate} onDateSelected={onDateSelected} /> }
          </div>
      </>
  )
}

export default App
