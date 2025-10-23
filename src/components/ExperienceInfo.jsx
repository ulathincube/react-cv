import Form from './Form';
import FormInput from './FormInput';
import Heading from './Heading';
import Button from './Button';

function ExperienceInfo() {
  return (
    <>
      <Heading title='Experience' />
      <Form>
        <FormInput type='text' label='Company' id='company' />
        <FormInput type='text' label='Position' id='position' />
        <FormInput type='text' label='Responsibilities' id='responsibilities' />
        <FormInput type='date' label='Start Date' id='start-date' />
        <Button />
      </Form>
    </>
  );
}

export default ExperienceInfo;
