import Form from './Form';
import FormInput from './FormInput';
import Heading from './Heading';
import ButtonControls from './ButtonControls';

function EducationInfo({
  onStudyEnter: { setSchool, setStudy, setGraduation },
  study: { school, graduation, study },
  onShowDisplay,
}) {
  return (
    <>
      <Heading title='Education' />
      <Form>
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
        <ButtonControls onButtonPress={onShowDisplay} />
      </Form>
    </>
  );
}

export default EducationInfo;
