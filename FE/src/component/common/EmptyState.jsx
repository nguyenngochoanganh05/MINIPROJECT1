function EmptyState({ message }) {

    return (

        <div className="py-20 text-center">

            <div className="text-6xl mb-4">
                📂
            </div>

            <h2 className="text-xl font-semibold">

                {message}

            </h2>

        </div>

    );

}

export default EmptyState;