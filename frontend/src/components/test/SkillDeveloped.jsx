function SkillDeveloped (props) {
    return (
        <div>
            <h2 className="text-lg font-bold">{props.skill}</h2>
            <button
                className="bg-green-500 text-white p-3 rounded-lg mt-4 hover:bg-blue-700 transition-colors duration-500"
                onClick={() => alert(props.skill)}>LearnMore</button>
        </div>
    )
}

export default SkillDeveloped