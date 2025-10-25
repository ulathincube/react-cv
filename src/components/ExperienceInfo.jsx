import Form from './Form';
import FormInput from './FormInput';
import Heading from './Heading';
import ButtonControls from './ButtonControls';

function ExperienceInfo({
  onExperienceEnter: {
    setCompany,
    setStartDate,
    setResponsibilities,
    setPosition,
  },
  experience: { company, startDate, responsibilities, position },
  onShowDisplay,
}) {
  return (
    <>
      <Heading title='Experience' />
      <Form>
        <FormInput
          type='text'
          label='Company'
          id='company'
          onFormEnter={setCompany}
          formText={company}
        />
        <FormInput
          type='text'
          label='Position'
          id='position'
          onFormEnter={setPosition}
          formText={position}
        />
        <FormInput
          type='text'
          label='Responsibilities'
          id='responsibilities'
          onFormEnter={setResponsibilities}
          formText={responsibilities}
        />
        <FormInput
          type='date'
          label='Start Date'
          id='start-date'
          onFormEnter={setStartDate}
          formText={startDate}
        />
        <ButtonControls onButtonPress={onShowDisplay} />
      </Form>
    </>
  );
}

export default ExperienceInfo;
