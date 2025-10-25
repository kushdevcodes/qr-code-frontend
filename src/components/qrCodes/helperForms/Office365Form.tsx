const Office365Form = ({ typeData, setTypeData }: any) => {
    return (
        <input
            type="text"
            placeholder="Enter Office 365 Link"
            value={typeData.office365Link || ""}
            onChange={(e) => setTypeData({ ...typeData, office365Link: e.target.value })}
            className="w-full border border-gray-300 rounded-lg px-4 py-2"
        />
    )
}

export default Office365Form;