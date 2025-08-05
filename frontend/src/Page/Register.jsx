export default function register(){
    return(
        <>
        <h1>
            <div className="register-cointainer">
                <div className="form">
                    <h2>Register</h2>

                    <input type="text"
                    id="username"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required/>

                    <input type="text" 
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required/>
                    <button>Register</button>
                </div>
            </div>
        </h1>
        </>
    )
}