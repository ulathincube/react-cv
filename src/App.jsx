import './styles/index.css';
import { useState } from 'react';
import InfoDetails from './components/InfoDetails';
import InfoDisplay from './components/InfoDisplay';

function App() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [contact, setContact] = useState('');
  const [showDisplay, setShowDisplay] = useState(false);

  const [school, setSchool] = useState('');
  const [study, setStudy] = useState('');
  const [graduation, setGraduation] = useState('');

  const [company, setCompany] = useState('');
  const [position, setPosition] = useState('');
  const [responsibilities, setResponsibilities] = useState('');
  const [startDate, setStartDate] = useState('');

  return (
    <div className='app'>
      <InfoDetails
        onShowDisplay={setShowDisplay}
        onUserEnter={{ setName, setEmail, setContact }}
        onStudyEnter={{ setSchool, setStudy, setGraduation }}
        onExperienceEnter={{
          setCompany,
          setPosition,
          setResponsibilities,
          setStartDate,
        }}
        user={{ name, email, contact }}
        study={{ school, study, graduation }}
        experience={{ company, position, responsibilities, startDate }}
      />
      {showDisplay && (
        <InfoDisplay
          user={{ name, email, contact, showDisplay }}
          study={{ school, study, graduation }}
          experience={{ company, position, responsibilities, startDate }}
        />
      )}
    </div>
  );
}

export default App;
