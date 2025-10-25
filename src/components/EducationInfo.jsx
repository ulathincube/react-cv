import FormGroup from './FormGroup';
import FormInput from './FormInput';
import Heading from './Heading';

function EducationInfo({
  onStudyEnter: { setSchool, setStudy, setGraduation },
  study: { school, graduation, study },
}) {
  return (
    <>
      <Heading title='Education' />
      <FormGroup>
        <FormInput
          type='text'
          label='School'
          id='school'
          onFormEnter={setSchool}
          formText={school}
        />
        <FormInput
          type='text'
          label='Title of Study'
          id='studies'
          onFormEnter={setStudy}
          formText={study}
        />
        <FormInput
          type='date'
          label='Graduation Date'
          id='complete'
          onFormEnter={setGraduation}
          formText={graduation}
        />
      </FormGroup>
    </>
  );
}

export default EducationInfo;
