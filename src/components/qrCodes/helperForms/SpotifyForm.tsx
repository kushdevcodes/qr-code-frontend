const SpotifyForm = ({ typeData, setTypeData }: any) => {
    return (
        <input
            type="text"
            placeholder="Enter Spotify Link"
            value={typeData.spotifyLink || ""}
            onChange={(e) => setTypeData({ ...typeData, spotifyLink: e.target.value })}
            className="w-full border border-gray-300 rounded-lg px-4 py-2"
        />
    )
}

export default SpotifyForm;