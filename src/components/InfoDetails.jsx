import UserInfo from './UserInfo';
import EducationInfo from './EducationInfo';
import ExperienceInfo from './ExperienceInfo';

function InfoDetails({
  onUserEnter,
  user,
  onStudyEnter,
  study,
  onExperienceEnter,
  experience,
  onShowDisplay,
}) {
  return (
    <section>
      <UserInfo
        onUserEnter={onUserEnter}
        user={user}
        onShowDisplay={onShowDisplay}
      />
      <EducationInfo
        onStudyEnter={onStudyEnter}
        study={study}
        onShowDisplay={onShowDisplay}
      />
      <ExperienceInfo
        onExperienceEnter={onExperienceEnter}
        experience={experience}
        onShowDisplay={onShowDisplay}
      />
    </section>
  );
}

export default InfoDetails;
