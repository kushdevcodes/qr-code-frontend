const PaymentForm = ({ typeData, setTypeData }: any) => {
    return (
        <input
            type="text"
            placeholder="Enter Payment Link"
            value={typeData.paymentLink || ""}
            onChange={(e) => setTypeData({ ...typeData, paymentLink: e.target.value })}
            className="w-full border border-gray-300 rounded-lg px-4 py-2"
        />
    )
}

export default PaymentForm;