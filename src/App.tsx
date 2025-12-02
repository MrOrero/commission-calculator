import { useEffect, useState } from 'react'
import './App.css'

const dataset: any = {
  "tiers": {
    "standard": {
      "name": "Standard",
      "description": "For new merchants",
      "paymentMethods": {
        "card": {
          "percentageFee": 1.5,
          "baseFee": 50,
          "capAmount": null
        },
        "bankTransfer": {
          "percentageFee": 1.0,
          "baseFee": 30,
          "capAmount": 2000
        },
        "ussd": {
          "percentageFee": 0.8,
          "baseFee": 40,
          "capAmount": null
        },
        "wallet": {
          "percentageFee": 0.5,
          "baseFee": 20,
          "capAmount": 1000
        }
      }
    },
    "silver": {
      "name": "Silver",
      "description": "For merchants processing ₦5M+ monthly",
      "paymentMethods": {
        "card": {
          "percentageFee": 1.3,
          "baseFee": 50,
          "capAmount": null
        },
        "bankTransfer": {
          "percentageFee": 0.8,
          "baseFee": 25,
          "capAmount": 1500
        },
        "ussd": {
          "percentageFee": 0.6,
          "baseFee": 35,
          "capAmount": null
        },
        "wallet": {
          "percentageFee": 0.4,
          "baseFee": 15,
          "capAmount": 800
        }
      }
    },
    "gold": {
      "name": "Gold",
      "description": "For merchants processing ₦20M+ monthly",
      "paymentMethods": {
        "card": {
          "percentageFee": 1.1,
          "baseFee": 40,
          "capAmount": null
        },
        "bankTransfer": {
          "percentageFee": 0.6,
          "baseFee": 20,
          "capAmount": 1000
        },
        "ussd": {
          "percentageFee": 0.5,
          "baseFee": 30,
          "capAmount": null
        },
        "wallet": {
          "percentageFee": 0.3,
          "baseFee": 10,
          "capAmount": 500
        }
      }
    },
    "platinum": {
      "name": "Platinum",
      "description": "For enterprise merchants processing ₦100M+ monthly",
      "paymentMethods": {
        "card": {
          "percentageFee": 0.9,
          "baseFee": 30,
          "capAmount": null
        },
        "bankTransfer": {
          "percentageFee": 0.4,
          "baseFee": 15,
          "capAmount": 800
        },
        "ussd": {
          "percentageFee": 0.4,
          "baseFee": 25,
          "capAmount": null
        },
        "wallet": {
          "percentageFee": 0.2,
          "baseFee": 10,
          "capAmount": 300
        }
      }
    }
  },
  "minimumFee": 10,
  "refundPolicy": {
    "feesReturned": true,
    "description": "Full fees returned on refunds"
  }
}
const paymentMethods = ['card', 'bankTransfer', 'ussd', 'wallet']
const tiers = ['standard', 'silver', 'gold', 'platinum']

interface Fees {
  baseFee: number;
  percentageCommission: number;
  totalFees: number;
  amountRecieved: number;
}

function App() {
  const [fees, setFees] = useState<Fees>();
  const [transactionAmount, setTransactionAmount] = useState(0)
  const [selectedTier, setSelectedTier] = useState("");
  const [selectedPaymentMethod, setSelectedPayment] = useState("");

  useEffect(() => {
    calculateFees()
  }, [selectedTier, selectedPaymentMethod, transactionAmount])

  const calculateFees = () => {
    if (!selectedTier || !selectedPaymentMethod) {
      return;
    }
    const tiers = dataset.tiers;
    const selectedPaymentMethodData = tiers[selectedTier].paymentMethods[selectedPaymentMethod];
    const baseFee = selectedPaymentMethodData.baseFee;

    const percentageFee = selectedPaymentMethodData.percentageFee;
    const percentageCommission = (percentageFee / 100) * baseFee;
    const totalFees = baseFee + percentageCommission
    const amountRecieved = transactionAmount - totalFees
    setFees({
      baseFee,
      amountRecieved,
      percentageCommission,
      totalFees
    })
  }

  const handleSelectChange = (event: any, isTier: boolean) => {
    const value = event.target.value;
    if (!value.length) {
      throw new Error()
    }
    isTier ? setSelectedTier(value) : setSelectedPayment(value)
  }

  const handleInputChange = (event: any) => {
    const value = event.target.value;
    if (value === ''){
      setTransactionAmount(0)
      return;
    }
    setTransactionAmount(value);
  }

  return (
    <>
      <div>Commision Calculator</div>

      <form className='form_calculator'>
        <label>Transaction Amount</label>
        <input type="number" name="amount" onChange={handleInputChange} />
        
        <label>Merchant Tier</label>
        <select name="tier" onChange={(e) => handleSelectChange(e, true)}>
          <option value="">Select Tier</option>
          {tiers.map((tier, index) => {
            return <option value={tier} key={index}>{tier}</option>
          })}
        </select>

        <label>Payment Method</label>
        <select name="paymentMethod" onChange={(e) => handleSelectChange(e, false)}>
          <option value="">Select Payment method</option>
          {paymentMethods.map((paymentMethod, index) => {
            return <option value={paymentMethod} key={index}>{paymentMethod}</option>
          })}
        </select>
      </form>


      <p>base fee: {fees?.baseFee}</p>
      <p>percentage commission: {fees?.percentageCommission}</p>
      <p>Total fee: {fees?.totalFees}</p>
      {
        transactionAmount !== 0 &&
        <p>Amount to Recieve: {fees?.amountRecieved}</p>
      }

    </>
  )
}

export default App
