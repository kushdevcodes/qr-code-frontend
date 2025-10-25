const TelegramForm = ({ typeData, setTypeData }: any) => {
    return (
        <input
            type="text"
            placeholder="Enter Telegram Link"
            value={typeData.telegramLink || ""}
            onChange={(e) => setTypeData({ ...typeData, telegramLink: e.target.value })}
            className="w-full border border-gray-300 rounded-lg px-4 py-2"
        />
    )
}

export default TelegramForm;