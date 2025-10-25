const SocialMediaForm = ({ typeData, setTypeData }: any) => {
    return (
        <input
            type="text"
            placeholder="Enter Social Media Link"
            value={typeData.socialMediaLink || ""}
            onChange={(e) => setTypeData({ ...typeData, socialMediaLink: e.target.value })}
            className="w-full border border-gray-300 rounded-lg px-4 py-2"
        />
    )
}

export default SocialMediaForm;