import React from 'react'

function Card({ children, title, color = 'blue', icon, footer }) {
  const colorClasses = {
    blue: 'border-blue-500 bg-gradient-to-r from-blue-400 to-blue-600',
    green: 'border-green-500 bg-gradient-to-r from-green-400 to-green-600',
    purple: 'border-purple-500 bg-gradient-to-r from-purple-400 to-purple-600',
    red: 'border-red-500 bg-gradient-to-r from-red-400 to-red-600',
  }

  return (
    <div
      className={`border-l-4 ${colorClasses[color]} p-6 rounded-lg shadow-md 
      transform transition duration-300 hover:scale-105 hover:shadow-xl 
      backdrop-blur-md bg-opacity-80 text-white`}
    >
      {title && (
        <h3 className="flex items-center text-xl font-bold mb-3">
          {icon && <span className="mr-2">{icon}</span>}
          {title}
        </h3>
      )}
      <div className="text-gray-100">{children}</div>
      {footer && <div className="mt-4">{footer}</div>}
    </div>
  )
}

function Container({ children, layout = 'vertical' }) {
  const layoutClasses = {
    vertical: 'flex flex-col space-y-4',
    horizontal: 'flex flex-row space-x-4',
    grid: 'grid grid-cols-1 md:grid-cols-2 gap-6',
  }
  return <div className={layoutClasses[layout]}>{children}</div>
}

const ChildrenProps = () => {
  return (
    <section className="p-8 bg-white rounded-xl text-gray-900 shadow-lg">
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel nostrum
        deleniti incidunt omnis officiis aliquid laboriosam aliquam dolore
        molestias et!
      </p>

      <div className="space-y-6">
        <div>
          <h3 className="text-2xl text-gray-800 font-semibold mb-4">Extraordinary Cards </h3>

          <Container layout="grid">
            {/* User Profile Card */}
            <Card
              title="User Profile"
              color="green"
              icon={<span>👤</span>}
              footer={
                <button className="px-4 py-2 bg-white text-green-600 rounded-lg hover:bg-green-600 hover:text-white transition">
                  Edit Profile
                </button>
              }
            >
              <p className="mb-2">
                <strong>Name:</strong> Chetan Paudel
              </p>
              <p className="mb-2">
                <strong>Email:</strong> paudelchetan1112@gmail.com
              </p>
              <p className="mb-2">
                <strong>Role:</strong> Instructor
              </p>
            </Card>

            {/* Statistics Card */}
            <Card
              title="Statistics"
              color="blue"
              icon={<span>📊</span>}
              footer={
                <button className="px-4 py-2 bg-white text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition">
                  View More
                </button>
              }
            >
              <p className="mb-2">
                <strong>Name:</strong> Mark-Z.
              </p>
              <p className="mb-2">
                <strong>Email:</strong> markz@gmail.com
              </p>
              <p className="mb-2">
                <strong>Role:</strong> Founder at Meta
              </p>
            </Card>
          </Container>
        </div>
      </div>
    </section>
  )
}

export default ChildrenProps