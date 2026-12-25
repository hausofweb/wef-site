import { useRouter } from "next/dist/client/router";
import { useState } from "react";
import { PaystackButton } from "react-paystack";

const DonateBlock: React.FunctionComponent = () => {
  const router = useRouter();

  type Currency = "NGN" | "GHS" | "USD" | "ZAR";

  type returnCurrency = (currency: string) => Currency;

  const returnCurrency: returnCurrency = (currency) => {
    switch (currency) {
      case "NGN": {
        return "NGN";
      }

      case "GHS": {
        return "GHS";
      }

      case "USD": {
        return "USD";
      }

      case "ZAR": {
        return "ZAR";
      }

      default: {
        return "NGN";
      }
    }
  };

  const [email, setEmail] = useState("");
  const [amount, setAmount] = useState(0);
  const [currency, setCurrency] = useState("USD");

  return (
    <div
      className="text-body relative flex min-w-0 flex-col rounded-md border-0 bg-white bg-clip-border break-words"
      style={{ width: "24rem" }}
    >
      <h1 className="display-4 text-secondary mb-2 text-center font-light">
        Donate today!
      </h1>
      <form
        className="flex-auto p-4"
        onSubmit={(e) => {
          e.preventDefault();
        }}
      >
        <div className="mb-4">
          <label htmlFor="email-input" className="mb-2">
            Email:
          </label>
          <div className="input-group">
            <input
              type="email"
              name="email-input"
              id="emailAddress"
              required
              className="form-control"
              placeholder="janedoe@acme.com"
              onChange={(e) => setEmail(e.target.value)}
            />
            <div className="mt-1 hidden w-full text-[0.875em] text-[#dc3545]">
              Please enter a valid email
            </div>
          </div>
        </div>
        <div className="mb-4">
          <label htmlFor="amount" className="mb-2">
            Amount:
          </label>
          <div className="input-group">
            <span
              className="border-primary text-primary flex items-center rounded-md border border-r-0 bg-white px-3 py-1.5 text-center whitespace-nowrap"
              id="donate-amount"
            >
              {currency}
            </span>

            <input
              type="number"
              name="amount"
              id="amount"
              required
              className="form-control border-primary"
              placeholder="Enter your amount here..."
              aria-label="Amount"
              aria-describedby="donate-amount"
              onChange={(e) => setAmount(e.target.value as unknown as number)}
            />
          </div>
        </div>
        <div className="mb-4">
          <label htmlFor="currency" className="mb-2">
            Currency:
          </label>
          <select
            className="form-select"
            onChange={(e) => setCurrency(e.target.value)}
            value={currency}
          >
            <option value="USD">USD</option>
            <option value="ZAR">ZAR</option>
            <option value="GHS">GHS</option>
            <option value="NGN">NGN</option>
          </select>
        </div>
        <PaystackButton
          amount={amount * 100}
          email={email}
          currency={returnCurrency(currency)}
          reference={Date.now().toString()}
          publicKey="pk_test_50988ea6de4aa7a346924072a1d5974c42a88bbd"
          text="Donate"
          onSuccess={(ref: { reference: string }) => {
            router.push("/donate-complete");
            console.log(`Payment complete! Reference: ${ref.reference}`);
          }}
          onClose={() => {
            console.log("Closed payment window");
          }}
          className="btn-primary w-1/2 text-white"
        />
      </form>
    </div>
  );
};

export default DonateBlock;
