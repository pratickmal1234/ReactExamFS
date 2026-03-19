import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { updateTask } from './redux/notesSlices'

export const UpdateModul = () => {
    const navigate = useNavigate()
    const { title, description } = useLocation()
    const id = useParams()
    const dispatch = useDispatch()
    const [newtitle, seNewttitle] = useState(title)
    const [newdesc, seNewtdesc] = useState(description)


    const handleUpdate = (e) => {
        e.preventDefault()
        dispatch(updateTask())
    }
    return (
        <>
            <meta charSet="UTF-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <title>Forgot Password</title>
            <main id="content" role="main" className="w-full max-w-md">
                <div className="mt-[7rem] ml-[5rem] bg-white rounded-xl shadow-2xl dark:bg-gray-800 border-2 border-indigo-200 dark:border-indigo-900 transform transition-all duration-300 hover:scale-[1.01] animate-fade-in">
                    <div className="p-4 sm:p-7">
                        <div className="text-center">
                            <h2 className="block text-2xl font-bold text-indigo-800 dark:text-white mb-2">
                                Are you sure you want to delete?
                            </h2>

                        </div>
                        <div className="mt-5">
                            <form onsubmit="handleSubmit(event)">
                                <div className="grid gap-y-4">
                                    <div>
                                        <label
                                            htmlFor="email"
                                            className="block text-sm font-bold ml-1 mb-2 text-indigo-900 dark:text-white"
                                        >
                                            Title
                                        </label>
                                        <div className="relative">
                                            <input
                                                type="text"
                                                id="email"
                                                name="title"
                                                value={title}
                                                className="py-3 px-4 block w-full border-2 border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:border-indigo-800 focus:ring-2 focus:ring-indigo-800 dark:focus:ring-blue-900 dark:bg-gray-800 dark:text-white transition-all duration-300"
                                                required=""
                                                aria-describedby="email-error"
                                            />
                                        </div>
                                        <div>
                                            <label
                                                htmlFor="email"
                                                className="block text-sm font-bold ml-1 mb-2 text-indigo-900 dark:text-white"
                                            >
                                                Description
                                            </label>
                                            <div className="relative">
                                                <input
                                                    type="text"
                                                    id="email"
                                                    name="description"
                                                    value={description}
                                                    className="py-3 px-4 block w-full border-2 border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:border-indigo-800 focus:ring-2 focus:ring-indigo-800 dark:focus:ring-blue-900 dark:bg-gray-800 dark:text-white transition-all duration-300"
                                                    required=""
                                                    aria-describedby="email-error"
                                                />
                                            </div>
                                            <p
                                                className="hidden text-xs text-red-600 dark:text-red-400 mt-2"
                                                id="email-error"
                                            >
                                                Please include a valid email address so we can get back to you
                                            </p>
                                        </div>
                                        <button
                                            onClick={handleUpdate}
                                            className="py-3 px-4 inline-flex justify-center items-center gap-2 rounded-lg border border-transparent font-semibold bg-indigo-800 text-white hover:bg-blue-900 focus:outline-none focus:ring-2 focus:ring-indigo-800 focus:ring-offset-2 transition-all duration-300 hover:scale-[1.02] dark:focus:ring-offset-gray-800"
                                        >
                                            Update
                                        </button>
                                        <button
                                            onClick={() => { navigate("/home") }}
                                            className="py-3 ml-4 mt-2 px-4 inline-flex justify-center items-center gap-2 rounded-lg border border-transparent font-semibold bg-indigo-800 text-white hover:bg-blue-900 focus:outline-none focus:ring-2 focus:ring-indigo-800 focus:ring-offset-2 transition-all duration-300 hover:scale-[1.02] dark:focus:ring-offset-gray-800"
                                        >
                                            Cancle
                                        </button>
                                    </div></div>
                            </form>
                        </div>
                    </div>
                </div>
                <p className="mt-3 flex justify-center items-center text-center divide-x divide-gray-300 dark:divide-gray-700">
                    <a
                        className="pr-3.5 inline-flex items-center gap-x-2 text-sm text-white decoration-2 hover:underline hover:text-indigo-200 transition-colors duration-300"
                        href="https://github.com/Badrnej"
                        target="_blank"
                    >
                        <svg
                            className="w-3.5 h-3.5"
                            xmlns="http://www.w3.org/2000/svg"
                            width={16}
                            height={16}
                            fill="currentColor"
                            viewBox="0 0 16 16"
                        >
                            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
                        </svg>
                        View Github
                    </a>
                    <a
                        className="pl-3 inline-flex items-center gap-x-2 text-sm text-white decoration-2 hover:underline hover:text-indigo-200 transition-colors duration-300"
                        href="#"
                    >
                        Contact us!
                    </a>
                </p>
            </main>
            <style
                dangerouslySetInnerHTML={{
                    __html:
                        "\n        @keyframes fadeIn {\n            from { opacity: 0; transform: translateY(-10px); }\n            to { opacity: 1; transform: translateY(0); }\n        }\n        .animate-fade-in {\n            animation: fadeIn 0.5s ease-out forwards;\n        }\n    "
                }}
            />
        </>

    )
}
