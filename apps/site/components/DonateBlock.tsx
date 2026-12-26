import { useRouter } from "next/dist/client/router";
import { useState } from "react";
import { PaystackButton } from "react-paystack";

import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";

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
    <Card className="w-full max-w-sm min-w-0 gap-0 rounded-2xl pt-8 pb-0 break-words shadow-lg">
      <h1 className="text-secondary mb-2 text-center text-4xl font-light md:text-5xl">
        Donate today!
      </h1>
      <CardContent className="flex-auto p-6">
        <form
          onSubmit={(e) => {
            e.preventDefault();
          }}
        >
          <div className="mb-4">
            <label htmlFor="email-input" className="mb-2 block font-medium">
              Email:
            </label>
            <div>
              <Input
                type="email"
                name="email-input"
                id="emailAddress"
                required
                placeholder="janedoe@acme.com"
                onChange={(e) => setEmail(e.target.value)}
              />
              <div className="mt-1 hidden w-full text-sm text-red-600">
                Please enter a valid email
              </div>
            </div>
          </div>
          <div className="mb-4">
            <label htmlFor="amount" className="mb-2 block font-medium">
              Amount:
            </label>
            <div className="flex">
              <span
                className="border-primary text-primary flex items-center rounded-l-lg border border-r-0 bg-white px-3 font-semibold whitespace-nowrap"
                id="donate-amount"
              >
                {currency}
              </span>

              <Input
                type="number"
                name="amount"
                id="amount"
                required
                className="border-primary min-w-0 flex-1 rounded-l-none"
                placeholder="Enter your amount here..."
                aria-label="Amount"
                aria-describedby="donate-amount"
                onChange={(e) => setAmount(e.target.value as unknown as number)}
              />
            </div>
          </div>
          <div className="mb-4">
            <label htmlFor="currency" className="mb-2 block font-medium">
              Currency:
            </label>
            <NativeSelect
              className="w-full"
              onChange={(e) => setCurrency(e.target.value)}
              value={currency}
            >
              <NativeSelectOption value="USD">USD</NativeSelectOption>
              <NativeSelectOption value="ZAR">ZAR</NativeSelectOption>
              <NativeSelectOption value="GHS">GHS</NativeSelectOption>
              <NativeSelectOption value="NGN">NGN</NativeSelectOption>
            </NativeSelect>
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
            className={buttonVariants({ className: "w-full" })}
          />
        </form>
      </CardContent>
    </Card>
  );
};

export default DonateBlock;
