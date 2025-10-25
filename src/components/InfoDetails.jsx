import UserInfo from './UserInfo';
import EducationInfo from './EducationInfo';
import ExperienceInfo from './ExperienceInfo';
import Form from './Form';
import Button from './Button';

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
    <Form>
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
      <Button onButtonPress={onShowDisplay} />
    </Form>
  );
}

export default InfoDetails;
