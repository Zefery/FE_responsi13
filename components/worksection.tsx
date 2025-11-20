'use client'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Container, Row, Col } from 'react-bootstrap';

function WorkSection() {
    return (
        <Container >
            <Row className='mb-3'>
                <Col md={12} className="text-center" id="action2">
                    <h2>What We Work</h2>
                    <p>Kami berdedikasi pada Realisasi Mimpi Anda.</p>
                </Col>
            </Row>
            <Row>
                <Col md={4} className="mb-3">
                    <Card>
                        <Card.Img variant="top" src="/images/image-44.jpg"></Card.Img>
                        <Card.Body>
                            <Card.Title>
                                Make Dream
                            </Card.Title>
                            <Card.Text>
                                Merealisasikan Visi Anda.
                            </Card.Text>
                            <Button variant="primary">Read More</Button>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4} className="mb-3">
                    <Card>
                        <Card.Img variant="top" src="/images/image-45.jpg"></Card.Img>
                        <Card.Body>
                            <Card.Title>
                                Make Future
                            </Card.Title>
                            <Card.Text>
                                Menciptakan Masa Depan yang Berkelanjutan.
                            </Card.Text>
                            <Button variant="primary">Read More</Button>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4} className="mb-3">
                    <Card>
                        <Card.Img variant="top" src="/images/image-46.jpg"></Card.Img>
                        <Card.Body>
                            <Card.Title>
                                Make Happy
                            </Card.Title>
                            <Card.Text>
                                Membawa Kebahagiaan dan Kepuasan Sejati.
                            </Card.Text>
                            <Button variant="primary">Read More</Button>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    )
}

export default WorkSection;