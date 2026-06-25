import React from "react";

function Footer() {
    return (
        <footer className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-white py-14 px-6 mt-20">

            <div className="absolute top-0 left-0 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl"></div>

            <div className="relative max-w-6xl mx-auto">

                <div className="text-center mb-10">

                    <h2 className="text-3xl md:text-4xl font-bold">
                        AI Resume Assistant
                    </h2>

                    <p className="text-gray-300 mt-3 max-w-2xl mx-auto">
                        Built with React and AI to create ATS-friendly resumes,
                        analyze job descriptions, and generate professional cover letters.
                    </p>

                </div>

                <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl px-8 py-10 shadow-2xl">


                    <div className="flex flex-col md:flex-row items-center justify-center gap-6">

                        <div className="flex items-center gap-2 text-lg">

                            <span className="text-gray-300">
                                Developed by:
                            </span>

                            <span className="font-bold text-white">
                                Vikas Boddu
                            </span>

                        </div>

                        <a
                            href="mailto:vikas934776@example.com"
                            className="!no-underline flex items-center gap-2 text-white bg-indigo-500 hover:bg-indigo-600 px-6 py-3 rounded-full font-semibold transition hover:scale-105"
                        >

                            <span>
                                📧
                            </span>
                            vikas934776@gmail.com
                        </a>

                        <a
                            href="https://digitalheroesco.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="!no-underline flex items-center gap-2 text-white bg-indigo-500 hover:bg-indigo-600 px-6 py-3 rounded-full font-semibold transition hover:scale-105"
                        >

                            Built for Digital Heroes

                            <span>
                                ↗
                            </span>

                        </a>

                    </div>

                    <div className="mt-10 pt-6 border-t border-white/20 text-center">

                        <p className="text-gray-300">
                            🚀 Deployed on Vercel Free Plan
                        </p>

                        <p className="text-gray-300 mt-2">
                            💡 Built using only free tools — ₹0 spent
                        </p>

                        <p className="text-sm text-gray-400 mt-5">
                            © {new Date().getFullYear()} AI Resume Assistant
                        </p>

                    </div>

                </div>

            </div>

        </footer>
    );
}

export default Footer;