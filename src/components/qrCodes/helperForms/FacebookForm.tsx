const FacebookForm = ({ typeData, setTypeData }: any) => {
    return (
        <input
            type="text"
            placeholder="Enter Facebook Link"
            value={typeData.facebookLink || ""}
            onChange={(e) => setTypeData({ ...typeData, facebookLink: e.target.value })}
            className="w-full border border-gray-300 rounded-lg px-4 py-2"
        />
    )
}

export default FacebookForm;