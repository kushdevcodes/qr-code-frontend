const GoogleFormForm = ({ typeData, setTypeData }: any) => {
    return (
        <input
            type="text"
            placeholder="Enter Google Form Link"
            value={typeData.googleFormLink || ""}
            onChange={(e) => setTypeData({ ...typeData, googleFormLink: e.target.value })}
            className="w-full border border-gray-300 rounded-lg px-4 py-2"
        />
    )
}

export default GoogleFormForm;