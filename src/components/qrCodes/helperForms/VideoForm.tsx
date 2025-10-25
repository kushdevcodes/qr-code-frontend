const VideoForm = ({ typeData, setTypeData }: any) => {
    return (
        <input
            type="text"
            placeholder="Enter Video Link"
            value={typeData.videoLink || ""}
            onChange={(e) => setTypeData({ ...typeData, videoLink: e.target.value })}
            className="w-full border border-gray-300 rounded-lg px-4 py-2"
        />
    )
}

export default VideoForm;