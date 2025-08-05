import {Link} from 'react-router-dom'
export default function Withdraw() {
    return (
        <>
            <div className="topup-container">
                <Link to="/home" className="btn-back">Kembali</Link>
                <h2 className="topup-title">Tarik Tunai</h2>
                <div className="topup-form">
                    <input
                        type="number"
                        className="input-topup"
                        placeholder="Masukan Nominal"
                    />
                    <button className="btn-topup-submit">Tarik Tunai</button>
                </div>
            </div>
        </>
    );
}