import NavbarComponent from "../components/Navbarcomponets";
import { Container, Table, Card, Row, Col } from "react-bootstrap";

const DashboardPage = () => {
    return (
        <>
        <NavbarComponent />
        <Container className="mt-5">
            <Row className="justify-content-center">
                <Col md={12}>
                <Card>
                <Card.Body>
                    <h3>Data pengguna</h3>
                    <Table striped bordered hover responsive>
                        <thead>
                            <tr>
                                <th>No</th>
                                <th>Nama</th>
                                <th>Email</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td></td>
                                <td></td>
                                <td></td>
                                <td></td>
                            </tr>
                        </tbody>
                    </Table>
                </Card.Body>
                </Card>
                </Col>
            </Row>
        </Container>
        </>
    );  
}

export default DashboardPage;