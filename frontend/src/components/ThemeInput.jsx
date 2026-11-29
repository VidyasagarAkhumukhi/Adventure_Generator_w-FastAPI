import { useState } from "react";

function ThemeInput({ onSubmit }) {
    const [theme, setTheme] = useState("")
    const [error, setError] = useState("")

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!theme.trim()) {
            setError("Please enter a theme name")
            return
        }

        onSubmit(theme)
    }

    return <div className="theme-input-container">
        <h2>Generate your Adventure</h2>
        <p>Enter a theme for your interactive story</p>

        <form onSubmit={handleSubmit}>
            <div className="input-group">
                <input
                    type="text"
                    value={theme}
                    onChange={(e) => setTheme(e.target.value)}
                    placeholder="Enter Theme (eg. Pirates, Space, medieval...)"
                    className={error ? 'error' : ''}
                    name="" id="" />
                {error && <p className="error-text">{error}</p>}

            </div>
            <button className="generate-btn" type="submit">Generate Story</button>
        </form>
    </div>
}

export default ThemeInput