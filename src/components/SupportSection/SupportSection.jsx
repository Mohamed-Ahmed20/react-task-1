import "./SupportSection.css"
export default function homepage() {
  return (
     <div className="support-page">
        <div className="photo">
            <img src="https://assets.nicepagecdn.com/d2cc3eaa/6374224/images/team-4-min.png" alt="support" />
        </div>
        <div className="content">
            <div className="s">
            <h2>24/7/365 Support</h2>
                <p> Sample text. Click to select the Text Element. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
            </div>
            <div className="free">
                <p>Image From</p>
                <a href="#">FreePik</a>

            </div>
            <div className="b">
                <button>Get Started</button>
            </div>

        </div>
    </div>
  )
}
