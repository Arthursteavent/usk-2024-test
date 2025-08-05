import {Link} from 'react-router-dom'
export default function Topup() {
    return (
        <>
            <div className="topup-container">
                <Link to="/home" className="btn-back">Kembali</Link>
                <h2 className="topup-title">TopUp</h2>
                <div className="topup-form">
                    <input
                        type="number"
                        className="input-topup"
                        placeholder="Masukan Nominal"
                    />
                    <button className="btn-topup-submit">TopUp</button>
                </div>
            </div>
        </>
    );
}
