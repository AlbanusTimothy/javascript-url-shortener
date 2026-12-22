const assert = require('chai').assert;

const { getUserByEmail, urlsForUser } = require('../helpers');

// getUserByEmail Test
const testUsers = {
    'abc': {
        id: 'abc',
        email: 'mrwhipper@example.com',
        password: '*******'
    },
    'xyz': {
        id: 'xyz',
        email: 'janedoe@example.com',
        password: '***********'
    }
};

describe('#getUserByEmail', () => {
    it('should return a new user with a valid email', () => {
        const user = getUserByEmail('janedoe@example.com', testUsers);
        assert.equal(user, testUsers.xyz);
    });

    it('should return undefined when looking for a non-existent email', () => {
        const user = getUserByEmail('wronguser@example.com', testUsers);
        assert.equal(user, undefined);
    });
});

// urlsForUser Test
const testUrls = {
    'abcd': {
        longURL: 'http://www.myself1.com',
        userID: 'Janedoe'
    },
    'xywz': {
        longURL: 'http://www.myself2.com',
        userID: 'Janedoe2'
    },
    'jfkd': {
        longURL: 'http://www.myself3.com',
        userID: 'Janedoe'
    }
};

describe('#urlsForUser', () => {
    it('should return the corresponding urls for a valid user', () => {
        const userUrls = urlsForUser('Janedoe', testUrls);

        const expectedResult = {
            'abcd': {
                longURL: 'http://www.myself1.com',
                userID: 'Janedoe'
            },
            'jfkd': {
                longURL: 'http://www.myself3.com',
                userID: 'Janedoe'
            }
        };

        assert.deepEqual(userUrls, expectedResult);
    });

    it('should return an empty object for a non-existent user', () => {
        const userUrls = urlsForUser('crystal', testUrls);
        assert.deepEqual(userUrls, {});
    });
});