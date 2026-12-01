class Seat():
    def __init__(self, id):
        self._id = id
        self._status = 'AVAILABLE'

    @property
    def status(self):
        return self._status

    def book(self):
        if self._status != 'HELD':
            raise ValueError('we cannot book a non held seat')
        self._status = 'BOOKED'

    def held(self):
        if self._status != 'AVAILABLE':
            raise ValueError('seat is not Available')
        self._status = 'HELD'

    def release(self):
        if self._status != 'HELD':
            raise ValueError('we cannot release a non held seat')
        self._status = 'AVAILABLE'
