const LinkedInForm = ({ typeData, setTypeData }: any) => {
    return (
        <input
            type="text"
            placeholder="Enter LinekdIn Link"
            value={typeData.linkedinLink || ""}
            onChange={(e) => setTypeData({ ...typeData, linkedinLink: e.target.value })}
            className="w-full border border-gray-300 rounded-lg px-4 py-2"
        />
    )
}

export default LinkedInForm;