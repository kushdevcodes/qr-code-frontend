const InstagramForm = ({ typeData, setTypeData }: any) => {
    return (
        <input
            type="text"
            placeholder="Enter Instagram Link"
            value={typeData.instagramLink || ""}
            onChange={(e) => setTypeData({ ...typeData, instagramLink: e.target.value })}
            className="w-full border border-gray-300 rounded-lg px-4 py-2"
        />
    )
}

export default InstagramForm;