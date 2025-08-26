import { check, sleep } from "k6";
import { createWallet, depositFunds} from "../modules/apiclient.js";

export function depositFlow() {
    const createWalletRes = createWallet('EUR',3,'j65rAKpBz2qh7YQXJ1s-a614EGfbe3bmVFZPejp50nY')
    check(createWalletRes, {
        'create wallet': (r) => r.status === 201,
        'wallet sid is present': (r) => r.json('sid') !== null
    })
    console.log("this is us to", createWalletRes)

    const wallet_sid = createWalletRes.json('sid')
    if (wallet_sid) {
        sleep(1)
        const depositResp = depositFunds(wallet_sid);
        check(depositResp, {
            'successfully deposited': (r) => r.status === 200,
            'amount matches': (r) => r.json('amount') === 300,
        }
        )
    }
}