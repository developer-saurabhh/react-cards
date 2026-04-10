
const Card = (props) => {

    return (
        <div className="card">
            <div>
                <div className='top'>
                    <h4>{props.availability}</h4>
                    <h4>{props.charges}</h4>
                </div>
                <div className='center'>
                    <img src={props.profileImg} alt="pfp" />
                    <h2>{props.name}</h2>
                    <h3>{props.title}</h3>
                    <h3>{props.agency}</h3>
                    <h3>{props.majorSkills}</h3>
                </div>
                <div className="bottom">
                   <p>{props.shortDescription}</p>
                   <button>
                    view profile
                   </button>
                </div>
            </div>
        </div>
    )
}

export default Card