import React, { useState } from 'react'

const App = () => {

  const [title, settitle] = useState('')
  const [description, setdescription] = useState('')
  const [task, settask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault()

    const copyTask = [...task]

    copyTask.push({
      title,
      description
    })

    settask(copyTask)

    settitle('')
    setdescription('')
  }

  return (

    <div className='h-screen lg:flex bg-black text-white'>

      {/* LEFT SIDE FORM */}

      <form
        onSubmit={submitHandler}
        className='flex flex-col lg:w-1/2 items-start gap-4 p-10'
      >

        <h1 className='text-4xl font-bold'>
          ADD NOTES
        </h1>

        <input
          className='bg-gray-200 w-full max-w-xl h-12 px-4 rounded-lg text-black outline-none'
          type="text"
          placeholder='Enter Note Heading'
          value={title}
          onChange={(e) => settitle(e.target.value)}
        />

        <textarea
          className='bg-gray-200 w-full max-w-xl h-40 p-4 rounded-lg text-black outline-none resize-none'
          placeholder='Enter Note Content'
          value={description}
          onChange={(e) => setdescription(e.target.value)}
        />

        <button
          className='bg-white text-black font-semibold w-full max-w-xl h-12 rounded-lg hover:bg-gray-300 transition'
          type='submit'
        >
          Add Note
        </button>

      </form>

      {/* RIGHT SIDE NOTES */}

      <div className='lg:w-1/2 lg:border-l-2 p-10 overflow-hidden'>

        <h1 className='text-4xl font-bold'>
          Your Notes
        </h1>

        <div className='flex flex-wrap gap-5 mt-5 h-full overflow-auto'>

          {task.map(function (elem, index) {

            return (

              <div
                key={index}

                className='relative flex flex-col justify-between h-56 w-44 overflow-hidden rounded-2xl bg-cover bg-center p-5 text-white shadow-lg'

                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800')"
                }}
              >

                {/* DARK OVERLAY */}

                <div className='absolute inset-0 bg-black/50'></div>

                {/* CARD CONTENT */}

                <div className='relative z-10 flex flex-col justify-between h-full'>

                  <div className='space-y-3'>

                    <h2 className='text-xl font-bold break-all'>
                      {elem.title}
                    </h2>

                    <p className='text-sm leading-relaxed break-all text-gray-200'>
                      {elem.description}
                    </p>

                  </div>

                  <button
                    className='bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition self-center'

                    onClick={() => {

                      const copyTask = [...task]

                      copyTask.splice(index, 1)

                      settask(copyTask)

                    }}
                  >
                    Delete
                  </button>

                </div>

              </div>

            )

          })}

        </div>

      </div>

    </div>

  )

}

export default App