import React from 'react'
import { Anchor, Div, Heading, Paragraph } from '../../ui/common'
import type { PageNotFoundProps } from './types'
import { DivPageNotFound } from './styled'

const PageNotFound: React.FC<PageNotFoundProps> = ({ componentName }) => {
    return (
        <DivPageNotFound>
            <Div textAlign="center">
                <Heading level={2}>404</Heading>
                <Heading level={3}>{componentName} Not Found </Heading>
                <Paragraph mb="1rem">The page you are looking for does not exist.</Paragraph>
                <Anchor button to="/">Back to Home</Anchor>
            </Div>
        </DivPageNotFound >
    )
}

export default PageNotFound;