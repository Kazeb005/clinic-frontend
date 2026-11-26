import React from 'react'

function ClinicButton({buttonLabel,buttonAction}) {
  return (
    <div>
        <button onClick={buttonAction}>{buttonLabel}</button>
    </div>
  )
}

export default ClinicButton