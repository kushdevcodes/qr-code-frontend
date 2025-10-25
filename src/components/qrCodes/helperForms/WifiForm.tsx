const WifiForm = ({ typeData, setTypeData }: any) => {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-gray-700 font-semibold mb-1">Network Name (SSID)</label>
        <input
          type="text"
          placeholder="e.g. MyHomeWiFi"
          value={typeData.ssid || ""}
          onChange={(e) => setTypeData({ ...typeData, ssid: e.target.value })}
          className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-green-300"
        />
      </div>

      <div>
        <label className="block text-gray-700 font-semibold mb-1">Password</label>
        <input
          type="text"
          placeholder="e.g. mypassword123"
          value={typeData.password || ""}
          onChange={(e) => setTypeData({ ...typeData, password: e.target.value })}
          className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-green-300"
        />
      </div>

      <div>
        <label className="block text-gray-700 font-semibold mb-1">Encryption Type</label>
        <select
          value={typeData.encryption || "WPA"}
          onChange={(e) => setTypeData({ ...typeData, encryption: e.target.value })}
          className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-green-300"
        >
          <option value="WPA">WPA/WPA2</option>
          <option value="WEP">WEP</option>
          <option value="">None</option>
        </select>
      </div>

      <div className="flex items-center space-x-2">
        <input
          type="checkbox"
          checked={typeData.hidden || false}
          onChange={(e) => setTypeData({ ...typeData, hidden: e.target.checked })}
          className="h-4 w-4"
        />
        <label className="text-gray-700">Hidden Network</label>
      </div>
    </div>
  );
};

export default WifiForm;
