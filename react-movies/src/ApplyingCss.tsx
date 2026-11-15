import styles from './ApplyingCss.module.css'

function ApplyingCss() {

  const subHeader = 'YEs! this is a React Application';

  const double = (value : number) => value *2;
  
  const viteLogo = '/favicon.svg';

  const redSquare = {
    backgroundColor: 'red',
    width: '150px',
    height: '25px',
    marginLeft: '1rem'
  }

  return(
    <>
      <h1>Hello World!</h1>
      <h3 className='main'>{subHeader.toUpperCase()}</h3>
      <h4 className={styles.main}>The double of 3 is {double(3)}</h4>
      <img src={viteLogo} alt='Vite Logo'/>
      <div style={redSquare}></div>
      <div style={{backgroundColor: 'blue', width:'100px', height:'40px',marginLeft:'1rem'}}></div>

    </>
  )
}

export default ApplyingCss
