export const Main = () => {
  return ( 
    <main>
        {/* SECTION 1 - MAIN  */}
        <section className="main">
        <h1 className="main-header">Facility Services, Simplified</h1>
        <p className="main-paragraph">
            From ianitorial to preventive maintenance, Limpiar's Managed Services give you
            a reliable, nationwide network of providers &mdash; all managed throw our platform.
        </p>
        <button className="btn main-btn">Get a Quotes</button>
        </section>

        {/* SECTION 2 - WHAT WE COVER  */}
        <section className="service-container">
            <h1 className="service-header">What We Cover</h1>
            <div className="service-list">
                {/* FIRST ITEM  */}
                <div className="service-item">
                    <div className="">

                        {/* SVG ICON HERE */}
                        <svg className="service-svg w-[48px] h-[48px] text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 17.4302V15h4.33332M5 17.4302V21h14v-6h-4.3333M5 17.4302c.38672.3365.923.5698 1.66666.5698 2.66664 0 2.66666-3 2.66666-3m5.33338 0H9.33332m5.33338 0s0 3-2.6667 3c-2.66668 0-2.66668-3-2.66668-3m5.33338 0s0 3 2.6666 3c.7437 0 1.28-.2333 1.6667-.5698m-7-9.43017c.1093 0 2-1.11929 2-2.5s-1.9079-2.5-2-2.5c-.0921 0-2 1.11929-2 2.5s1.8947 2.5 2 2.5Zm0 0V11m-6 0v4h12v-4H6Z"/>
                        </svg>

                    </div>
                    <div>
                        <h4 className="service-title WWC">Cleaning & Janitorial</h4>
                        <p className="service-paragraph">Daily, deep, or post-construction</p>
                    </div>
                </div>

                {/* SECOND ITEM  */}
                <div className="service-item">
                    <div className="">

                        {/* SVG ICON HERE */}
                        <svg className="service-svg w-[48px] h-[48px] text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                            <path fill-rule="evenodd" d="M20 10H4v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8ZM9 13v-1h6v1a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1Z" clip-rule="evenodd"/>
                            <path d="M2 6a2 2 0 0 1 2-2h16a2 2 0 1 1 0 4H4a2 2 0 0 1-2-2Z"/>
                        </svg>

                        </div>
                    <div>
                        <h4 className="service-title">Maintenance & Repairs</h4>
                        <p className="service-paragraph">HVAC, plumbing, electrical</p>
                    </div>
                </div>

                {/* THIRD ITEM  */}
                <div className="service-item">
                    <div className="">
                        {/* SVG ICON HERE */}
                        <svg className="service-svg w-[48px] h-[48px] text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 4h1.5L9 16m0 0h8m-8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm-8.5-3h9.25L19 7H7.312"/>
                        </svg>
                    </div>
                    <div>
                        <h4 className="service-title">Porter Services</h4>
                        <p className="service-paragraph">Onsite staffing for ongoing needs</p>
                    </div>
                </div>

                {/* FOURTH ITEM  */}
                <div className="service-item service-four">
                    <div className="">

                        {/* SVG ICON HERE */}
                        <svg className="service-svg w-[48px] h-[48px] text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.1" d="M8 7H5a2 2 0 0 0-2 2v4m5-6h8M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m0 0h3a2 2 0 0 1 2 2v4m0 0v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6m18 0s-4 2-9 2-9-2-9-2m9-2h.01"/>
                        </svg>

                    </div>
                    <div>
                        <h4 className="service-title">Specialty Services</h4>
                        <p className="service-paragraph">Floor care, windows,more</p>
                    </div>
                </div>
            </div>
        </section>

        {/* SECTION 3 - HOW IT WORKS  */}
        <section className="service-container">
            <h1 className="service-header">How It Works</h1>
            <div className="service-list">
                {/* FIRST ITEM  */}
                <div className="service-item">
                    <div className="service-icon"><span className="service-icon__number">1</span></div>
                    <div>
                        <h4 className="service-title">Request Service</h4>
                        <p className="service-paragraph">Use the platform to submit a request</p>
                    </div>
                </div>

                {/* SECOND ITEM  */}
                <div className="service-item">
                    <div className="service-icon"><span className="service-icon__number">2</span></div>
                    <div>
                        <h4 className="service-title">Get Matched</h4>
                        <p className="service-paragraph">Limpiar dispatches trusted providers</p>
                    </div>
                </div>

                {/* THIRD ITEM  */}
                <div className="service-item">
                    <div className="service-icon"><span className="service-icon__number">3</span></div>
                    <div>
                        <h4 className="service-title">Track Results</h4>
                        <p className="service-paragraph">View updates. invoices, and reports</p>
                    </div>
                </div>
            </div>
        </section>

        {/* SECTION 4 - 10,000+  */}
        <section className="service-container">
            <div className="service-list">
                {/* FIRST ITEM  */}
                <div className="">
                    <h1 className="service-header ten__thousand">10,000+</h1>
                    <p className="service-paragraph">vetted providers</p>
                </div>

                <div className="service-svg_100000-container">
                    {/* SVGs */}
                    <svg className="service-svg_10000 w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m4 12 2.66667-1 2.66666 1L12 11l2.6667 1 2.6666-1L20 12m-1 5H5v1c0 1.1046.89543 2 2 2h10c1.1046 0 2-.8954 2-2v-1ZM5 9.00003h14v-1c0-2.20914-1.7909-4-4-4H9c-2.20914 0-4 1.79086-4 4v1ZM18.5 14h-13c-.82843 0-1.5.6716-1.5 1.5 0 .8285.67157 1.5 1.5 1.5h13c.8284 0 1.5-.6715 1.5-1.5 0-.8284-.6716-1.5-1.5-1.5Z"/>
                    </svg>

                    <svg className="service-svg_10000 w-[48px] h-[48px] text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.1" d="M15 5v14M9 5v14M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z"/>
                    </svg>

                    <svg className="service-svg_10000 w-[48px] h-[48px] text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.1" d="M12 7.757v8.486M7.757 12h8.486M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/>
                    </svg>
                </div>

                <div>
                    <p className="service-paragraph italic">
                        "Limpiar saved us 20% while improving reliability across 12 locations"
                    </p>
                </div>
            </div>
        </section>

                {/* SECTION 4 - WHY LIMPIAR MANAGED SERVICES  */}
        <section className="service-container">
            <div className="service-list">
                {/* FIRST ITEM  */}
                <div className="why_limpiar-div-1">
                    <h1 className="service-header">Why Limpiar Managed Services?</h1>
                    <ul className="why_limpiar-list">
                        <li className="why_limpiar-item">Nationwide provider network</li>
                        <li className="why_limpiar-item">Verified + rated vendors</li>
                        <li className="why_limpiar-item">Consolidated billing & reporting</li>
                        <li className="why_limpiar-item">24/7 support</li>
                    </ul>
                </div>

                {/* SECOND ITEM */}
                <div className="why_limpiar-div-2">
                    <button className="btn why_limpiar-btn">
                        Request Managed <br />
                        Services Demo
                    </button>
                </div>
            </div>
        </section>
    </main>
   );
}