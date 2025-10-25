const TwitterForm = ({ typeData, setTypeData }: any) => {
    return (
        <input
            type="text"
            placeholder="Enter X / Twitter Link"
            value={typeData.twitterLink || ""}
            onChange={(e) => setTypeData({ ...typeData, twitterLink: e.target.value })}
            className="w-full border border-gray-300 rounded-lg px-4 py-2"
        />
    )
}

export default TwitterForm;