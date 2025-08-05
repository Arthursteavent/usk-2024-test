import {Link} from 'react-router-dom'
export default function Cart() {
    return (
        <>
            <div className="topup-container">
                <Link to="/home" className="btn-back">Kembali</Link>
                <h2>Keranjangmu</h2>
                <div className="card">
                    
                </div>
            </div>
        </>
    );
}
