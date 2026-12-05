import React from 'react'
import DetailsTop from './DetailsTop'
import Card from './card/Card'
import { auth } from '@/app/lib/auth'
import LogInButton from './LogInButton'
import { headers } from 'next/headers'

const Detail = async ({id}) => {
const session = await auth.api.getSession({
  headers: await headers()
});
  return (
    <div className="">
        <DetailsTop></DetailsTop>
      <Card id={id} ></Card>
    </div>
  )
}

export default Detail
