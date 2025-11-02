import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Button,Badge } from 'react-bootstrap';

const BootstrapExample = () => {
  return (


    // bootstrap

    <>
    <div>BootstrapExample
    <button className='btn-btn-success'>Add</button>
    <button className='btn-btn-danger'>Delete</button>

     
      {/* react bootstarp */}

    </div>
     <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="success">Success</Button>
      <Button variant="warning">Warning</Button>
      <Button variant="danger">Danger</Button>
      <Button variant="info">Info</Button>
      <Button variant="light">Light</Button>
      <Button variant="dark">Dark</Button>
      <Button variant="link">Link</Button>
      <hr/>
      <div>
        <h1>
            Example heading <Badge bg='secondary'>new</Badge>
        </h1>
        <h2>
             Example heading <Badge bg='secondary'>new</Badge>
        </h2>

        <h3>
             Example heading <Badge bg='secondary'>new</Badge>
        </h3>
        
            
            <h4>
                 Example heading <Badge bg='secondary'>new</Badge>
            </h4>
            <h5>
                 Example heading <Badge bg='secondary'>new</Badge>
            </h5>
            <h6>
                 Example heading <Badge bg='secondary'>new</Badge>
            </h6>
      </div>
      </>
  )
}

export default BootstrapExample
