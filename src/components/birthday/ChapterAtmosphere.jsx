import '../../styles/atmosphere.css';

// Lightweight depth treatment kept separate from the chapter content.
const ChapterAtmosphere = ({ world, background }) => (
  <>
    <div className={`chapter-background chapter-background-${world}`} style={{ backgroundImage: `url(${background})` }} aria-hidden="true" />
    <div className={`chapter-atmosphere chapter-atmosphere-${world}`} aria-hidden="true">
      {world === 'walkingdead' && <><div className="survival-fog survival-fog-one" /><div className="survival-fog survival-fog-two" /></>}
    </div>
  </>
);

export default ChapterAtmosphere;
