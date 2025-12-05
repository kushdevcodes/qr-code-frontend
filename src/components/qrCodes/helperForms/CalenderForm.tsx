const CalenderForm = ({ typeData, setTypeData }: any) => {
    return (
        <input
            type="text"
            placeholder="Enter Calender Link"
            value={typeData.calenderLink || ""}
            onChange={(e) => setTypeData({ ...typeData, calenderLink: e.target.value })}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-none focus:outline-none"
        />
    )
}

export default CalenderForm;